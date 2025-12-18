import Editor from 'ckeditor5-custom-build';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import React from 'react';
import './index.scss';
import { Base64 } from 'js-base64';

type Props = {
  setFieldValue?: any;
  fieldName?: any;
  value: string;
  setState?: (e: any) => void;
  limitedToolbar?: boolean;
  placeholder?: string;
  isDisable?: boolean;
  fitContent?: boolean;
};

const CkEditor: React.FC<Props> = ({ setFieldValue, fieldName, value, isDisable, limitedToolbar, setState, fitContent, placeholder }) => {
  let toolbarItems: string[] = [];

  if (isDisable) {
    toolbarItems = [];
  } else if (limitedToolbar) {
    toolbarItems = ['undo', 'redo', '|', 'bold', 'italic', 'underline'];
  } else {
    toolbarItems = ['undo', 'redo', '|', 'heading', '|', 'bold', 'italic', 'underline', '|', 'fontsize', 'fontcolor', 'alignment', '|', 'bulletedList', 'numberedList', '|', 'link', 'insertTable'];
  }

  const isEncoded = (value: string) => {
    try {
      return btoa(atob(value)) === value;
    } catch (err) {
      return false;
    }
  }

  return (
    <div className={`${fitContent ? 'fit-content' : 'min-height'} ${isDisable ? 'disabled-ckeditor toolbar-border no-padding' : ''}`}>
      <CKEditor
        disabled={isDisable}
        editor={Editor}
        onChange={(event, editor) => {
          setFieldValue ? setFieldValue(fieldName, Base64.encode(editor.getData())) : '';
          setState ? setState(Base64.encode(editor.getData())) : '';
        }}
        data={isEncoded(value) ? Base64.decode(value) : value}
        config={{
          placeholder: placeholder? placeholder : 'Insert Data',
          toolbar: {
            items: toolbarItems,
            shouldNotGroupWhenFull: true,
          },
        }}

      />
    </div>
  );
};

export default CkEditor;
