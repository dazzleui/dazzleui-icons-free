const {createElement}=require("react");
const {LinearFilmVideoTriangleInstrument}=require("../icons/LinearFilmVideoTriangleInstrument.cjs");
const styles={linear:LinearFilmVideoTriangleInstrument};
function TriangleInstrument({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TriangleInstrument=TriangleInstrument;
