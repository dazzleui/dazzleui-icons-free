const {createElement}=require("react");
const {LinearFilesFileExclamation}=require("../icons/LinearFilesFileExclamation.cjs");
const styles={linear:LinearFilesFileExclamation};
function FileExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileExclamation=FileExclamation;
