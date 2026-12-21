const {createElement}=require("react");
const {LinearFilesClipboardAttachment}=require("../icons/LinearFilesClipboardAttachment.cjs");
const styles={linear:LinearFilesClipboardAttachment};
function ClipboardAttachment({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClipboardAttachment=ClipboardAttachment;
