const {createElement}=require("react");
const {LinearFilesClipboardMinus}=require("../icons/LinearFilesClipboardMinus.cjs");
const styles={linear:LinearFilesClipboardMinus};
function ClipboardMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClipboardMinus=ClipboardMinus;
