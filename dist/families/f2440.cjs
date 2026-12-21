const {createElement}=require("react");
const {LinearEditingCircleMinus}=require("../icons/LinearEditingCircleMinus.cjs");
const styles={linear:LinearEditingCircleMinus};
function CircleMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleMinus=CircleMinus;
