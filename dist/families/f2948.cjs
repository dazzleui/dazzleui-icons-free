const {createElement}=require("react");
const {LinearMediaPlaybackCirclePause}=require("../icons/LinearMediaPlaybackCirclePause.cjs");
const styles={linear:LinearMediaPlaybackCirclePause};
function CirclePause({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CirclePause=CirclePause;
