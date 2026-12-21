const {createElement}=require("react");
const {LinearFilesFolderImage}=require("../icons/LinearFilesFolderImage.cjs");
const styles={linear:LinearFilesFolderImage};
function FolderImage({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FolderImage=FolderImage;
