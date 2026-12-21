const {createElement}=require("react");
const {LinearEditingPen}=require("../icons/LinearEditingPen.cjs");
const styles={linear:LinearEditingPen};
function Pen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Pen=Pen;
