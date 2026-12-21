const {createElement}=require("react");
const {LinearMapsDiamondTurnRight}=require("../icons/LinearMapsDiamondTurnRight.cjs");
const styles={linear:LinearMapsDiamondTurnRight};
function DiamondTurnRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DiamondTurnRight=DiamondTurnRight;
