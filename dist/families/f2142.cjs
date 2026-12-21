const {createElement}=require("react");
const {LinearCodingRectangleCode}=require("../icons/LinearCodingRectangleCode.cjs");
const styles={linear:LinearCodingRectangleCode};
function RectangleCode({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RectangleCode=RectangleCode;
