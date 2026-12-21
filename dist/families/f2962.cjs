const {createElement}=require("react");
const {LinearMediaPlaybackPause}=require("../icons/LinearMediaPlaybackPause.cjs");
const styles={linear:LinearMediaPlaybackPause};
function Pause({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Pause=Pause;
