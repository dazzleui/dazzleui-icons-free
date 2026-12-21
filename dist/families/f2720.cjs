const {createElement}=require("react");
const {LinearFilesFolderArrowRight}=require("../icons/LinearFilesFolderArrowRight.cjs");
const styles={linear:LinearFilesFolderArrowRight};
function FolderArrowRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FolderArrowRight=FolderArrowRight;
