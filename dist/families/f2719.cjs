const {createElement}=require("react");
const {LinearFilesFolderArrowLeft}=require("../icons/LinearFilesFolderArrowLeft.cjs");
const styles={linear:LinearFilesFolderArrowLeft};
function FolderArrowLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FolderArrowLeft=FolderArrowLeft;
