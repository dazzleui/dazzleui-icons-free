const {createElement}=require("react");
const {LinearFilesClipboardUser}=require("../icons/LinearFilesClipboardUser.cjs");
const styles={linear:LinearFilesClipboardUser};
function ClipboardUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClipboardUser=ClipboardUser;
