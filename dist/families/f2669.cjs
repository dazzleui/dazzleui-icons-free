const {createElement}=require("react");
const {LinearFilesFileCode}=require("../icons/LinearFilesFileCode.cjs");
const styles={linear:LinearFilesFileCode};
function FileCode({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileCode=FileCode;
