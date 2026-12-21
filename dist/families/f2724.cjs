const {createElement}=require("react");
const {LinearFilesFolderExclamation}=require("../icons/LinearFilesFolderExclamation.cjs");
const styles={linear:LinearFilesFolderExclamation};
function FolderExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FolderExclamation=FolderExclamation;
