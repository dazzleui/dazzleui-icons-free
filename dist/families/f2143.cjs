const {createElement}=require("react");
const {LinearCodingRectangleTerminal}=require("../icons/LinearCodingRectangleTerminal.cjs");
const styles={linear:LinearCodingRectangleTerminal};
function RectangleTerminal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RectangleTerminal=RectangleTerminal;
