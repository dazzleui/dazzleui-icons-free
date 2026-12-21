const {createElement}=require("react");
const {LinearFilesFileWired}=require("../icons/LinearFilesFileWired.cjs");
const styles={linear:LinearFilesFileWired};
function FileWired({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileWired=FileWired;
