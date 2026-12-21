const {createElement}=require("react");
const {LinearMediaPlaybackCircleStop}=require("../icons/LinearMediaPlaybackCircleStop.cjs");
const styles={linear:LinearMediaPlaybackCircleStop};
function CircleStop({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleStop=CircleStop;
