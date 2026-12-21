const {createElement}=require("react");
const {LinearMediaPlaybackBackwardFast}=require("../icons/LinearMediaPlaybackBackwardFast.cjs");
const styles={linear:LinearMediaPlaybackBackwardFast};
function BackwardFast({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BackwardFast=BackwardFast;
