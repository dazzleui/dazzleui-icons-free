const {createElement}=require("react");
const {LinearShapesDazzlingStar}=require("../icons/LinearShapesDazzlingStar.cjs");
const styles={linear:LinearShapesDazzlingStar};
function DazzlingStar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DazzlingStar=DazzlingStar;
