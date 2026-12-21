const {createElement}=require("react");
const {LinearFilesFolderArrowDown}=require("../icons/LinearFilesFolderArrowDown.cjs");
const styles={linear:LinearFilesFolderArrowDown};
function FolderArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FolderArrowDown=FolderArrowDown;
