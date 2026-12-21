const {createElement}=require("react");
const {LinearFilesFolderInfo}=require("../icons/LinearFilesFolderInfo.cjs");
const styles={linear:LinearFilesFolderInfo};
function FolderInfo({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FolderInfo=FolderInfo;
