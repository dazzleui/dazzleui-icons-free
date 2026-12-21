const {createElement}=require("react");
const {LinearEditingPaintRoller}=require("../icons/LinearEditingPaintRoller.cjs");
const styles={linear:LinearEditingPaintRoller};
function PaintRoller({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PaintRoller=PaintRoller;
