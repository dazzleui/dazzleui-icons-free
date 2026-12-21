const {createElement}=require("react");
const {LinearArrowsFlipBackward}=require("../icons/LinearArrowsFlipBackward.cjs");
const styles={linear:LinearArrowsFlipBackward};
function FlipBackward({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FlipBackward=FlipBackward;
