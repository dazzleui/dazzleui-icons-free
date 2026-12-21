const {createElement}=require("react");
const {LinearMediaPlaybackPlayPause}=require("../icons/LinearMediaPlaybackPlayPause.cjs");
const styles={linear:LinearMediaPlaybackPlayPause};
function PlayPause({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PlayPause=PlayPause;
