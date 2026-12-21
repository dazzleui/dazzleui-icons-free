const {createElement}=require("react");
const {LinearFilesClipboardArrowDown}=require("../icons/LinearFilesClipboardArrowDown.cjs");
const styles={linear:LinearFilesClipboardArrowDown};
function ClipboardArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClipboardArrowDown=ClipboardArrowDown;
