const {createElement}=require("react");
const {LinearFilmVideoFrame}=require("../icons/LinearFilmVideoFrame.cjs");
const styles={linear:LinearFilmVideoFrame};
function Frame({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Frame=Frame;
