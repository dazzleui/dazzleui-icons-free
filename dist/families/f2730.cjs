const {createElement}=require("react");
const {LinearFilesFolderPlus}=require("../icons/LinearFilesFolderPlus.cjs");
const styles={linear:LinearFilesFolderPlus};
function FolderPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FolderPlus=FolderPlus;
