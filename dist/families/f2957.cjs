const {createElement}=require("react");
const {LinearMediaPlaybackExpandAlt2}=require("../icons/LinearMediaPlaybackExpandAlt2.cjs");
const styles={linear:LinearMediaPlaybackExpandAlt2};
function ExpandAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ExpandAlt2=ExpandAlt2;
