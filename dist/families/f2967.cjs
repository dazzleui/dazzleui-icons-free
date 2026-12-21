const {createElement}=require("react");
const {LinearMediaPlaybackVolumeMax}=require("../icons/LinearMediaPlaybackVolumeMax.cjs");
const styles={linear:LinearMediaPlaybackVolumeMax};
function VolumeMax({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.VolumeMax=VolumeMax;
