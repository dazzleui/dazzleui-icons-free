const {createElement}=require("react");
const {LinearFilesFolderShield}=require("../icons/LinearFilesFolderShield.cjs");
const styles={linear:LinearFilesFolderShield};
function FolderShield({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FolderShield=FolderShield;
