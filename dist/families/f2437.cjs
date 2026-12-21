const {createElement}=require("react");
const {LinearEditingCircleDotsHorizontal}=require("../icons/LinearEditingCircleDotsHorizontal.cjs");
const styles={linear:LinearEditingCircleDotsHorizontal};
function CircleDotsHorizontal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleDotsHorizontal=CircleDotsHorizontal;
