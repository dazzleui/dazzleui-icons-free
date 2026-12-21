const {createElement}=require("react");
const {LinearImagesImageSquareCheck}=require("../icons/LinearImagesImageSquareCheck.cjs");
const styles={linear:LinearImagesImageSquareCheck};
function ImageSquareCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ImageSquareCheck=ImageSquareCheck;
