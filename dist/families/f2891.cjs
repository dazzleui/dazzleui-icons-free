const {createElement}=require("react");
const {LinearImagesImagePen}=require("../icons/LinearImagesImagePen.cjs");
const styles={linear:LinearImagesImagePen};
function ImagePen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ImagePen=ImagePen;
