const {createElement}=require("react");
const {LinearMoneyScaleUnbalancedFlip}=require("../icons/LinearMoneyScaleUnbalancedFlip.cjs");
const styles={linear:LinearMoneyScaleUnbalancedFlip};
function ScaleUnbalancedFlip({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ScaleUnbalancedFlip=ScaleUnbalancedFlip;
