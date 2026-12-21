const {createElement}=require("react");
const {LinearArrowsShuffle}=require("../icons/LinearArrowsShuffle.cjs");
const styles={linear:LinearArrowsShuffle};
function Shuffle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Shuffle=Shuffle;
