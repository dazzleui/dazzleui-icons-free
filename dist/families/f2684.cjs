const {createElement}=require("react");
const {LinearFilesFileInfo}=require("../icons/LinearFilesFileInfo.cjs");
const styles={linear:LinearFilesFileInfo};
function FileInfo({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FileInfo=FileInfo;
