const {createElement}=require("react");
const {LinearEditingDrawSquare}=require("../icons/LinearEditingDrawSquare.cjs");
const styles={linear:LinearEditingDrawSquare};
function DrawSquare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DrawSquare=DrawSquare;
