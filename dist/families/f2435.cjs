const {createElement}=require("react");
const {LinearEditingBrush}=require("../icons/LinearEditingBrush.cjs");
const styles={linear:LinearEditingBrush};
function Brush({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Brush=Brush;
