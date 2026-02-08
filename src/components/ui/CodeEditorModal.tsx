import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import Spinner from "./Spinner";
import { editor } from "monaco-editor";

// Dynamically import Monaco Editor with no SSR
const MonacoEditor = dynamic(
  () => import("@monaco-editor/react").then((mod) => mod.default),
  { ssr: false }
);

interface CodeEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCode?: string;
  onSave: (code: string) => void;
}

// Code Editor Modal Component
const CodeEditorModal = ({
  isOpen,
  onClose,
  initialCode = "",
  onSave,
}: CodeEditorModalProps) => {
  const [code, setCode] = useState(initialCode);
  const [previewHtml, setPreviewHtml] = useState(initialCode);
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);

  // For handling Monaco Editor mount
  const handleEditorDidMount = (editor: editor.IStandaloneCodeEditor) => {
    editorRef.current = editor;
    // Focus the editor when it mounts
    editor.focus();
  };

  // Update preview immediately when code changes - real-time preview
  const handleCodeChange = (value: string | undefined) => {
    const newValue = value || "";
    setCode(newValue);
    setPreviewHtml(newValue); // Update preview in real-time
  };

  useEffect(() => {
    // Set initial preview
    setPreviewHtml(initialCode);
  }, [initialCode]);

  const handleSave = () => {
    // Get current value from Monaco editor
    const currentValue = editorRef.current?.getValue() || code;
    onSave(currentValue);
    onClose();
  };

  if (!isOpen) return null;

  // Create a full HTML document with Tailwind CSS included
  const fullHtmlPreview = `
<!DOCTYPE html>
<html lang="fa">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            primary: {
              50: '#f0fdf4',
              100: '#dcfce7',
              200: '#bbf7d0',
              300: '#86efac',
              400: '#4ade80',
              500: '#22c55e',
              600: '#16a34a',
              700: '#15803d',
              800: '#166534',
              900: '#14532d',
              950: '#052e16',
            },
            neutral: {
              50: '#fafafa',
              100: '#f5f5f5',
              200: '#e5e5e5',
              300: '#d4d4d4',
              400: '#a3a3a3',
              500: '#737373',
              600: '#525252',
              700: '#404040',
              800: '#262626',
              900: '#171717',
              950: '#0a0a0a',
            },
          }
        }
      }
    }
  </script>
  <style>
    body { 
      margin: 0;
      padding: 1rem;
      font-family: sans-serif;
    }
  </style>
</head>
<body>
  ${previewHtml}
</body>
</html>
	`;

  return (
    <div
      dir="ltr"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75"
    >
      <div className="bg-gray-800 w-4/5 h-[90vh] rounded-lg flex flex-col p-4 font-sans">
        <div className="flex justify-between items-center mb-4 flex-row-reverse">
          <div>
            <h2 className="text-white text-xl text-right font-medium">
              ویرایشگر کد
            </h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            X
          </button>
        </div>

        <div className="flex flex-1 gap-4">
          <div className="flex-1 flex flex-col">
            <div className="text-neutral-300 mb-2 text-sm">
              HTML/Tailwind CSS
            </div>
            <div className="flex-1 overflow-hidden rounded-md">
              <MonacoEditor
                height="100%"
                defaultLanguage="html"
                defaultValue={code}
                theme="vs-dark"
                onChange={handleCodeChange}
                onMount={handleEditorDidMount}
                loading={<Spinner />}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  wordWrap: "on",
                  automaticLayout: true,
                  formatOnPaste: true,
                  formatOnType: true,
                  tabSize: 2,
                  scrollBeyondLastLine: false,
                }}
              />
            </div>
          </div>

          <div className="flex-1 flex flex-col">
            <div className="text-neutral-300 mb-2 text-sm">پیش‌ نمایش</div>
            <div className="flex-1 bg-white rounded-md overflow-auto">
              <iframe
                title="پیش‌نمایش"
                className="w-full h-full"
                srcDoc={fullHtmlPreview}
                sandbox="allow-scripts allow-same-origin"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-500"
          >
            ذخیره تغییرات
          </button>
        </div>
      </div>
    </div>
  );
};

export default CodeEditorModal;
