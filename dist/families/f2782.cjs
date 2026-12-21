const {createElement}=require("react");
const {LinearFilmVideoSlidersSimple}=require("../icons/LinearFilmVideoSlidersSimple.cjs");
const styles={linear:LinearFilmVideoSlidersSimple};
function SlidersSimple({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SlidersSimple=SlidersSimple;
