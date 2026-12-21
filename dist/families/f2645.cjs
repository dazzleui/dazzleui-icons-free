const {createElement}=require("react");
const {LinearFilesClipboardText}=require("../icons/LinearFilesClipboardText.cjs");
const styles={linear:LinearFilesClipboardText};
function ClipboardText({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClipboardText=ClipboardText;
