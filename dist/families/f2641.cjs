const {createElement}=require("react");
const {LinearFilesClipboardList}=require("../icons/LinearFilesClipboardList.cjs");
const styles={linear:LinearFilesClipboardList};
function ClipboardList({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClipboardList=ClipboardList;
