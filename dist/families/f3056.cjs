const {createElement}=require("react");
const {LinearMoneyScaleUnbalanced}=require("../icons/LinearMoneyScaleUnbalanced.cjs");
const styles={linear:LinearMoneyScaleUnbalanced};
function ScaleUnbalanced({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ScaleUnbalanced=ScaleUnbalanced;
