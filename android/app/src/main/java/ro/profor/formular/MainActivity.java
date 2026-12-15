package ro.profor.formular;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Context;
import android.content.res.ColorStateList;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Build;
import android.os.Bundle;
import android.text.InputType;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.View;
import android.view.WindowInsets;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputConnection;
import android.view.inputmethod.InputConnectionWrapper;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;

public class MainActivity extends Activity {
    private static final String PREFERENCES = "formular";
    private static final String SHEET_KEY = "sheet";

    private AppendingEditText sheet;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            getWindow().setDecorFitsSystemWindows(false);
        }

        LinearLayout outer = new LinearLayout(this);
        outer.setBackgroundColor(Color.rgb(34, 34, 34));
        outer.setOrientation(LinearLayout.VERTICAL);
        int basePadding = dp(8);
        outer.setPadding(basePadding, basePadding, basePadding, basePadding);
        outer.setOnApplyWindowInsetsListener((view, insets) -> {
            int leftInset;
            int topInset;
            int rightInset;
            int bottomInset;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                android.graphics.Insets systemBars =
                        insets.getInsets(WindowInsets.Type.systemBars());
                android.graphics.Insets ime =
                        insets.getInsets(WindowInsets.Type.ime());
                leftInset = systemBars.left;
                topInset = systemBars.top;
                rightInset = systemBars.right;
                bottomInset = Math.max(systemBars.bottom, ime.bottom);
            } else {
                leftInset = insets.getSystemWindowInsetLeft();
                topInset = insets.getSystemWindowInsetTop();
                rightInset = insets.getSystemWindowInsetRight();
                bottomInset = insets.getSystemWindowInsetBottom();
            }
            view.setPadding(
                    basePadding + leftInset,
                    basePadding + topInset,
                    basePadding + rightInset,
                    basePadding + bottomInset);
            return insets;
        });

        LinearLayout container = new LinearLayout(this);
        container.setPadding(dp(8), dp(8), dp(8), dp(8));
        container.setOrientation(LinearLayout.VERTICAL);
        container.setBackgroundColor(Color.rgb(255, 255, 224));
        outer.addView(container, new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0, 1));

        LinearLayout actions = new LinearLayout(this);
        actions.setOrientation(LinearLayout.HORIZONTAL);
        container.addView(actions, new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, dp(48)));

        addActionButton(actions, "Clear", view -> sheet.setText(""));
        addActionButton(actions, "Load", view -> {
            String saved = getPreferences(MODE_PRIVATE).getString(SHEET_KEY, "");
            sheet.setText(saved);
            sheet.setSelection(sheet.length());
        });
        addActionButton(actions, "Save", view -> getPreferences(MODE_PRIVATE)
                .edit()
                .putString(SHEET_KEY, sheet.getText().toString())
                .apply());

        FrameLayoutWithBorder editor = new FrameLayoutWithBorder(this);
        LinearLayout.LayoutParams editorParams = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0, 1);
        editorParams.setMargins(0, dp(8), 0, 0);
        container.addView(editor, editorParams);

        sheet = new AppendingEditText(this);
        sheet.setTextSize(16);
        sheet.setTypeface(Typeface.MONOSPACE);
        sheet.setTextColor(Color.BLACK);
        sheet.setGravity(Gravity.TOP | Gravity.START);
        sheet.setPadding(dp(6), dp(6), dp(6), dp(6));
        sheet.setBackgroundColor(Color.rgb(238, 187, 238));
        sheet.setInputType(InputType.TYPE_CLASS_TEXT
                | InputType.TYPE_TEXT_FLAG_MULTI_LINE
                | InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS);
        sheet.setImeOptions(EditorInfo.IME_FLAG_NO_EXTRACT_UI
                | EditorInfo.IME_FLAG_NO_ENTER_ACTION);
        sheet.setHorizontallyScrolling(true);
        editor.addView(sheet, new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.MATCH_PARENT));

        setContentView(outer);
    }

    private void addActionButton(LinearLayout row, String label, View.OnClickListener listener) {
        Button button = new Button(this);
        button.setText(label);
        button.setTextColor(Color.WHITE);
        button.setTextSize(14);
        button.setAllCaps(false);
        button.setTypeface(Typeface.MONOSPACE);
        button.setBackgroundTintList(ColorStateList.valueOf(Color.rgb(85, 170, 85)));
        button.setOnClickListener(listener);
        LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(0,
                LinearLayout.LayoutParams.MATCH_PARENT, 1);
        params.setMargins(dp(2), 0, dp(2), 0);
        row.addView(button, params);
    }

    private int dp(float value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private void showBackspaceWarning() {
        new AlertDialog.Builder(this)
                .setMessage("Backspace is disabled!")
                .setPositiveButton(android.R.string.ok, null)
                .show();
    }

    private final class AppendingEditText extends EditText {
        AppendingEditText(Context context) {
            super(context);
            setOnKeyListener((view, keyCode, event) -> {
                if (event.getAction() != KeyEvent.ACTION_DOWN) {
                    return false;
                }
                if (keyCode == KeyEvent.KEYCODE_DEL) {
                    showBackspaceWarning();
                    return true;
                }
                if (keyCode == KeyEvent.KEYCODE_TAB) {
                    append("\t");
                    return true;
                }
                return false;
            });
        }

        @Override
        public InputConnection onCreateInputConnection(EditorInfo outAttrs) {
            InputConnection connection = super.onCreateInputConnection(outAttrs);
            if (connection == null) {
                return null;
            }
            return new InputConnectionWrapper(connection, true) {
                @Override
                public boolean commitText(CharSequence text, int newCursorPosition) {
                    AppendingEditText.this.setSelection(length());
                    return super.commitText(text, newCursorPosition);
                }

                @Override
                public boolean setComposingText(CharSequence text, int newCursorPosition) {
                    AppendingEditText.this.setSelection(length());
                    return super.setComposingText(text, newCursorPosition);
                }

                @Override
                public boolean deleteSurroundingText(int beforeLength, int afterLength) {
                    showBackspaceWarning();
                    return true;
                }

                @Override
                public boolean deleteSurroundingTextInCodePoints(int beforeLength, int afterLength) {
                    showBackspaceWarning();
                    return true;
                }

                @Override
                public boolean sendKeyEvent(KeyEvent event) {
                    if (event.getAction() == KeyEvent.ACTION_DOWN
                            && event.getKeyCode() == KeyEvent.KEYCODE_DEL) {
                        showBackspaceWarning();
                        return true;
                    }
                    return super.sendKeyEvent(event);
                }
            };
        }
    }

    private static final class FrameLayoutWithBorder extends android.widget.FrameLayout {
        FrameLayoutWithBorder(Context context) {
            super(context);
            GradientDrawable border = new GradientDrawable();
            border.setColor(Color.TRANSPARENT);
            float density = context.getResources().getDisplayMetrics().density;
            border.setStroke(Math.round(density * 4), Color.MAGENTA);
            setBackground(border);
            int padding = Math.round(density * 4);
            setPadding(padding, padding, padding, padding);
        }
    }
}
