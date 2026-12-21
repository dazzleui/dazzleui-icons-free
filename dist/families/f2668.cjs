const {createElement}=require("react");
const {LinearFilesFileCheck}=require("../icons/LinearFilesFileCheck.cjs");
const styles={linear:LinearFilesFileCheck};
function FileCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileCheck=FileCheck;
