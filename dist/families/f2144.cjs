const {createElement}=require("react");
const {LinearCodingRectangleXmark}=require("../icons/LinearCodingRectangleXmark.cjs");
const styles={linear:LinearCodingRectangleXmark};
function RectangleXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RectangleXmark=RectangleXmark;
