const {createElement}=require("react");
const {LinearFilesClipboardArrowUp}=require("../icons/LinearFilesClipboardArrowUp.cjs");
const styles={linear:LinearFilesClipboardArrowUp};
function ClipboardArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClipboardArrowUp=ClipboardArrowUp;
