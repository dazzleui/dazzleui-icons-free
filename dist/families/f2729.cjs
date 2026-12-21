const {createElement}=require("react");
const {LinearFilesFolderMinus}=require("../icons/LinearFilesFolderMinus.cjs");
const styles={linear:LinearFilesFolderMinus};
function FolderMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FolderMinus=FolderMinus;
