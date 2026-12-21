const {createElement}=require("react");
const {LinearEditingRectanglesMixed}=require("../icons/LinearEditingRectanglesMixed.cjs");
const styles={linear:LinearEditingRectanglesMixed};
function RectanglesMixed({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RectanglesMixed=RectanglesMixed;
