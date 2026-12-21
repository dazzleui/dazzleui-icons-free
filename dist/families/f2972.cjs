const {createElement}=require("react");
const {LinearMediaPlaybackVolumeXmark}=require("../icons/LinearMediaPlaybackVolumeXmark.cjs");
const styles={linear:LinearMediaPlaybackVolumeXmark};
function VolumeXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.VolumeXmark=VolumeXmark;
