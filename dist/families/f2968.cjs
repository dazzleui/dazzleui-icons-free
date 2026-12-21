const {createElement}=require("react");
const {LinearMediaPlaybackVolumeMin}=require("../icons/LinearMediaPlaybackVolumeMin.cjs");
const styles={linear:LinearMediaPlaybackVolumeMin};
function VolumeMin({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.VolumeMin=VolumeMin;
