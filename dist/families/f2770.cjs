const {createElement}=require("react");
const {LinearFilmVideoFilm}=require("../icons/LinearFilmVideoFilm.cjs");
const styles={linear:LinearFilmVideoFilm};
function Film({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Film=Film;
