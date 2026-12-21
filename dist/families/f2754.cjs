const {createElement}=require("react");
const {LinearFilmVideoClosedCaptioning}=require("../icons/LinearFilmVideoClosedCaptioning.cjs");
const styles={linear:LinearFilmVideoClosedCaptioning};
function ClosedCaptioning({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClosedCaptioning=ClosedCaptioning;
