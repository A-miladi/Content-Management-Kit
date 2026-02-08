"use client";
import ActionMenu, { DefaultActionMenuRender } from "@yoopta/action-menu-list";
import YooptaEditor, { YooptaEditorProps } from "@yoopta/editor";
import LinkTool, { DefaultLinkToolRender } from "@yoopta/link-tool";
import Toolbar, { DefaultToolbarRender } from "@yoopta/toolbar";
import { FC, useEffect, useRef } from "react";

const BRAND_GREEN = "#019460";
const EDITOR_STYLES = `
  .yoopta-editor {
    padding: 12px;
    direction: rtl;
    font-family: inherit;
    text-align: right;
  }

  /* تغییر تنظیمات پیش‌فرض برای راست-به-چپ بودن */
  .yoopta-editor [contenteditable="true"] {
    direction: rtl;
    text-align: right;
  }

  /* تنظیم رنگ دکمه‌ها و آیکون‌ها */
  .yoopta-editor button,
  .yoopta-editor [role="button"] {
    color: ${BRAND_GREEN} !important;
    fill: ${BRAND_GREEN} !important;
  }

  /* تنظیم استایل دکمه پلاس */
  .yoopta-plus-button {
    background-color: #f8f8f8 !important;
    border-radius: 4px;
  }
  /* تغییر چینش منوها برای RTL */
  .yoopta-menu {
    right: 0;
    left: auto;
  }
`;

const TextEditor: FC<YooptaEditorProps> = ({
  onChange,
  value,
  placeholder,
  className,
  plugins,
  editor,
}) => {
  const editorContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const styleElement = document.createElement("style");
    styleElement.textContent = EDITOR_STYLES;
    document.head.appendChild(styleElement);

    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

  useEffect(() => {
    const enhanceEditorStyles = () => {
      if (!editorContainerRef.current) return;

      const editorEl =
        editorContainerRef.current.querySelector(".yoopta-editor");
      if (!editorEl) return;
    };

    const timerId = setTimeout(enhanceEditorStyles, 100);
    return () => clearTimeout(timerId);
  }, []);

  const TOOLS = {
    Toolbar: {
      tool: Toolbar,
      render: DefaultToolbarRender,
    },
    ActionMenu: {
      tool: ActionMenu,
      render: DefaultActionMenuRender,
    },
    LinkTool: {
      tool: LinkTool,
      render: DefaultLinkToolRender,
    },
  };

  return (
    <div ref={editorContainerRef}>
      <YooptaEditor
        onChange={onChange}
        placeholder={placeholder}
        className={className}
        value={value}
        editor={editor}
        tools={TOOLS}
        plugins={plugins}
        autoFocus={true}
        style={{ color: "black" }}
      />
    </div>
  );
};

export default TextEditor;
