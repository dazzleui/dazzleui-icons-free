const {createElement}=require("react");
const {LinearFilesFolderArrowUp}=require("../icons/LinearFilesFolderArrowUp.cjs");
const styles={linear:LinearFilesFolderArrowUp};
function FolderArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FolderArrowUp=FolderArrowUp;
