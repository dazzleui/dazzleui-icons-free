const {createElement}=require("react");
const {LinearMediaPlaybackPlusMinus}=require("../icons/LinearMediaPlaybackPlusMinus.cjs");
const styles={linear:LinearMediaPlaybackPlusMinus};
function PlusMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PlusMinus=PlusMinus;
